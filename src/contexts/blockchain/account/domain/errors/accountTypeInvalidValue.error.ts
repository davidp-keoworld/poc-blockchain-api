import { DomainError, LocaleService } from "@keo/domain";
import container from "../../../../../apps/dependency-injection";

export class AccountTypeInvalidValueError extends DomainError {
  constructor() {
    super(container.get<LocaleService>('shared.LocaleService').translate('account.type.value.invalid'))
  }
}