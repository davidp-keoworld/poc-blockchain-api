import { DomainError, LocaleService } from '@keo/domain';

import container from '../../../../../apps/dependency-injection';

export class InvoiceStatusInvalidValueError extends DomainError {
  constructor() {
    super(container.get<LocaleService>('shared.LocaleService').translate('invoice.status.invalid.value'));
  }
}
