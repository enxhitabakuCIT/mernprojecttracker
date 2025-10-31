export class ServiceResponse {
    constructor(ok, data = null, error = null) {
        this.ok = ok;
        this.data = data;
        this.error = error;
    }

    static success(data) {
        return new ServiceResponse(true, data);
    }

    static failure(error) {
        return new ServiceResponse(false, null, error);
    }
}