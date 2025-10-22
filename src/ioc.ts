import { Container, decorate, injectable } from 'inversify';
import { Controller } from 'tsoa';

const iocContainer = new Container();

decorate(injectable(), Controller);

export { iocContainer };
