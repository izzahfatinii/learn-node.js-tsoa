import { Controller, Get, Route } from "tsoa";
import { HealthServices } from "../../services/healthServices";

@Route("api/v1")
export class HealthController extends Controller {
  private healthServices: HealthServices;

  constructor() {
    super();
    this.healthServices = new HealthServices();
  }

  @Get("/health")
  public welcome(): { message: string } {
    return {
      message: "Health Check OK!",
    };
  }

  @Get("/try_api")
  public async try_api() {
    return await this.healthServices.try_api();
  }

  @Get("/try_api2")
  public async try_api2() {
    return (await this.healthServices.try_api2()).users;
    // const result = await this.healthServices.try_api2().then((data) => {
    //   return data.users;
    // });

    // return result;
  }
}
