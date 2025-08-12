import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPrayerPeriod } from "../../services/oracao24hapi";
import {
  Container,
  ErrorAlert,
  FieldGroup,
  Form,
  InfoText,
  Label,
  Logo,
  Row,
  SubmitButton,
  TextInput,
  Title,
} from "./styles";

export default function Home() {
  const [form, setForm] = useState({
    churchName: "",
    prayerReason: "",
    startDate: "",
    endDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await createPrayerPeriod({
        churchName: form.churchName,
        prayerReasons: form.prayerReason,
        startDate: new Date(form.startDate),
        endDate: new Date(form.endDate),
      });
      setLoading(false);
      if (data.periodId) {
        const periodId = data.periodId.replace(/^PERIOD#/, "");
        navigate(`/period/${periodId}`);
      }
    } catch (error) {
      setLoading(false);
      setError("Erro ao criar período. Tente novamente.");
      console.error("Error creating prayer period:", error);
    }
  }

  return (
    <Container>
      <Logo src="/logo.png" alt="Logo da Igreja Cristã Maranata" />
      <Title>Criar Período de Oração</Title>
      <Form onSubmit={handleSubmit}>
        <TextInput
          name="churchName"
          placeholder="Nome da Igreja"
          value={form.churchName}
          onChange={handleChange}
          required
        />
        <TextInput
          name="prayerReason"
          placeholder="Motivo do Período"
          value={form.prayerReason}
          onChange={handleChange}
          required
        />
        <Row>
          <FieldGroup>
            <Label htmlFor="startDate">Início</Label>
            <TextInput
              as="input"
              name="startDate"
              id="startDate"
              type="date"
              value={form.startDate}
              onChange={handleChange}
              required
            />
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="endDate">Fim</Label>
            <TextInput
              as="input"
              name="endDate"
              id="endDate"
              type="date"
              value={form.endDate}
              onChange={handleChange}
              required
            />
          </FieldGroup>
        </Row>
        {error && <ErrorAlert>{error}</ErrorAlert>}
        <SubmitButton type="submit" disabled={loading}>
          {loading ? "Criando..." : "Criar Período"}
        </SubmitButton>
      </Form>
      <InfoText>
        <p>
          Após criar o período, você será direcionado para a página de
          agendamento de horários.
        </p>
        <p>
          Copie o link da página para compartilhar com os membros da sua igreja.
        </p>
      </InfoText>
    </Container>
  );
}
