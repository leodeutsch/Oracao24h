import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  createPrayerTime,
  fetchPeriod,
  type PeriodWithTime,
} from "../../services/oracao24hapi";
import {
  Container,
  CopyButton,
  Info,
  LoadingContainer,
  LoadingText,
  Logo,
  NameInput,
  ScheduleButton,
  ScheduledName,
  Slot,
  SlotContent,
  SlotsContainer,
  SlotTime,
  Spinner,
  Title,
} from "./styles";

function PrayerSlot({
  start,
  end,
  name,
  onSchedule,
  disabled,
}: {
  start: string;
  end: string;
  name?: string;
  onSchedule?: (name: string) => void;
  disabled?: boolean;
}) {
  const [inputName, setInputName] = useState("");
  const [loading, setLoading] = useState(false);
  const [scheduledName, setScheduledName] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    setScheduledName(undefined); // Reset if slot is reused
  }, [start, end, name]);

  const handleSchedule = async () => {
    if (!inputName.trim() || !onSchedule) return;
    setLoading(true);
    await onSchedule(inputName.trim());
    setLoading(false);
    setScheduledName(inputName.trim());
    setInputName("");
  };

  const displayName = name || scheduledName;

  return (
    <Slot>
      <SlotTime>
        {start} - {end}
      </SlotTime>
      {displayName ? (
        <ScheduledName>{displayName}</ScheduledName>
      ) : (
        <SlotContent>
          <NameInput
            type="text"
            placeholder="Seu nome"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            disabled={disabled || loading}
          />
          <ScheduleButton
            onClick={handleSchedule}
            disabled={disabled || loading || !inputName.trim()}
          >
            {loading ? "Agendando..." : "Agendar"}
          </ScheduleButton>
        </SlotContent>
      )}
    </Slot>
  );
}

function generateTimeSlots() {
  const slots: { start: string; end: string }[] = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 15) {
      const startHour = h.toString().padStart(2, "0");
      const startMin = m.toString().padStart(2, "0");
      let endH = h;
      let endM = m + 15;
      if (endM === 60) {
        endM = 0;
        endH = h + 1;
      }
      const endHour = endH.toString().padStart(2, "0");
      const endMin = endM.toString().padStart(2, "0");
      slots.push({
        start: `${startHour}:${startMin}`,
        end: `${endHour}:${endMin}`,
      });
    }
  }
  return slots;
}

export default function PrayerPeriod() {
  const { periodId } = useParams();
  const [periodWithTimes, setPeriodWithTimes] = useState<PeriodWithTime | null>(
    null
  );
  const [blocking, setBlocking] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!periodId) return;
    setLoading(true);
    fetchPeriod(periodId).then((res: any) => {
      setPeriodWithTimes(res);
      const initialBlocking: Record<string, boolean> = {};
      for (const t of res.times) {
        initialBlocking[t.timeString] = true;
      }
      setBlocking(initialBlocking);
      setLoading(false);
    });
  }, [periodId]);

  const timeNameMap: Record<string, string> = {};
  for (const t of periodWithTimes?.times || []) {
    timeNameMap[t.timeString] = t.name;
  }

  const slots = generateTimeSlots();

  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
        <LoadingText>Carregando horários...</LoadingText>
      </LoadingContainer>
    );
  }

  const handleSchedule = async (time: string, name: string) => {
    if (!periodId) return;
    setBlocking((b) => ({ ...b, [time]: true }));
    try {
      await createPrayerTime({ periodId, time, name });
      setPeriodWithTimes((prev: any) => ({
        ...prev,
        prayerTimeList: [
          ...(prev?.prayerTimeList || []),
          { periodId, timeString: time, name },
        ],
      }));
    } catch (error) {
      alert("Erro ao agendar horário");
      setBlocking((b) => ({ ...b, [time]: false }));
      console.error("Error scheduling prayer time:", error);
    }
  };

  return (
    <Container>
      <Logo src="/logo.png" alt="Logo da Igreja Cristã Maranata" />
      <Title>Período de Oração</Title>
      <Info>
        <p>
          <span className="bold">Igreja:</span>{" "}
          <span className="semibold">{periodWithTimes?.period.church}</span>
        </p>
        <p>
          <span className="bold">Motivo:</span>{" "}
          <span className="semibold">{periodWithTimes?.period.reason}</span>
        </p>
        <p>
          <span className="bold">Início:</span>{" "}
          <span className="semibold">
            {periodWithTimes?.period.startDate
              ? new Date(periodWithTimes.period.startDate).toLocaleDateString(
                  "pt-BR"
                )
              : ""}
          </span>
          {" - "}
          <span className="bold">Fim:</span>{" "}
          <span className="semibold">
            {periodWithTimes?.period.endDate
              ? new Date(periodWithTimes.period.endDate).toLocaleDateString(
                  "pt-BR"
                )
              : ""}
          </span>
        </p>
        <br />
        <p className="semibold">
          Escolha um horário disponível e agende sua participação!
        </p>
        <p>
          Para compartilhar esse Período de Oração, copie o Link no botão abaixo
          e envie para a Igreja.
        </p>
        <CopyButton
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert(
              "Link copiado para a área de transferência: " +
                window.location.href
            );
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <rect
              x="9"
              y="9"
              width="13"
              height="13"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
              fill="currentColor"
            />
            <rect
              x="3"
              y="3"
              width="13"
              height="13"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          Copiar Link
        </CopyButton>
      </Info>
      <SlotsContainer>
        {slots.map(({ start, end }) => (
          <PrayerSlot
            key={start}
            start={start}
            end={end}
            name={timeNameMap[start]}
            disabled={!!blocking[start]}
            onSchedule={
              timeNameMap[start]
                ? undefined
                : (name: string) => handleSchedule(start, name)
            }
          />
        ))}
      </SlotsContainer>
    </Container>
  );
}
