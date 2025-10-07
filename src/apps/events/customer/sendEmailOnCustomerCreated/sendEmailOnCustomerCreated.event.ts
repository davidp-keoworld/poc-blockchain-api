import { DomainEvent, DomainEventClass, DomainEventSubscriber, Result } from '@keo/domain';

import { SendEmail } from '../../../../contexts/customer/application/sendEmail/sendEmail.useCase';
import { CustomerCreateDomainEvent } from '../../../../contexts/customer/domain/events/customerCreate.domainEvent';
import { EventBase } from '../../eventBase';

export class SendEmailOnCustomerCreatedEvent extends EventBase implements DomainEventSubscriber<DomainEvent> {
  constructor(private readonly useCase: SendEmail) {
    super();
  }

  subscribedTo(): DomainEventClass[] {
    return [CustomerCreateDomainEvent];
  }

  async on(domainEvent: CustomerCreateDomainEvent): Promise<Result<boolean>> {
    return await this.useCase.run(domainEvent.data);
  }
}
