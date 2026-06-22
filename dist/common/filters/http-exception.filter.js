"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let AllExceptionsFilter = class AllExceptionsFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Error interno del servidor';
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();
            message =
                typeof exceptionResponse === 'string'
                    ? exceptionResponse
                    : exceptionResponse.message || exception.message;
        }
        else if (exception instanceof typeorm_1.QueryFailedError) {
            const pgError = exception;
            switch (pgError.code) {
                case '23505':
                    status = common_1.HttpStatus.CONFLICT;
                    message = 'El recurso ya existe';
                    break;
                case '23503':
                    status = common_1.HttpStatus.BAD_REQUEST;
                    message = 'El recurso referenciado no existe';
                    break;
                case '23502':
                    status = common_1.HttpStatus.BAD_REQUEST;
                    message = 'Faltan campos obligatorios';
                    break;
                case '23514':
                    status = common_1.HttpStatus.BAD_REQUEST;
                    message = 'Violación de restricción de integridad';
                    break;
                case '22001':
                    status = common_1.HttpStatus.BAD_REQUEST;
                    message = 'El valor excede la longitud permitida';
                    break;
                default:
                    status = common_1.HttpStatus.BAD_REQUEST;
                    message = 'Error en la base de datos';
            }
            console.error('QueryFailedError:', {
                code: pgError.code,
                constraint: pgError.constraint,
                detail: pgError.detail,
            });
        }
        else {
            console.error('Excepción no controlada:', exception);
        }
        response.status(status).json({
            statusCode: status,
            message: message,
            timestamp: new Date().toISOString(),
        });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=http-exception.filter.js.map