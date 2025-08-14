package com.douglas.oracao24h.period;

import java.time.LocalDate;
import org.springframework.stereotype.Service;
import com.douglas.oracao24h.periodWithTimes.Oracao24hRowRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PrayerPeriodService {
  private final PrayerPeriodRepository repository;
  private final Oracao24hRowRepository oracao24hRowRepository;

  public PrayerPeriodModel createPeriod(String churchName, String prayerReason, LocalDate startDate,
      LocalDate endDate) {
    PrayerPeriodModel period = new PrayerPeriodModel();
    period.setPeriodId(genPeriodIdPK());
    period.setTimeId("META");
    period.setChurch(churchName);
    period.setReason(prayerReason);
    period.setStartDate(startDate);
    period.setEndDate(endDate);

    return repository.save(period);
  }

  private String genPeriodIdPK() {
    long periodId = System.currentTimeMillis();
    String pk = "PERIOD#" + periodId;
    return pk;
  }

  public void deletePeriod(String periodId) {
    oracao24hRowRepository.deleteAllByPeriodId(periodId);
  }
}
