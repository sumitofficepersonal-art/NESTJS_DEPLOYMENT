import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class CalculatorService {
  constructor(private configService: ConfigService) {}

  calculateSum(value_a: number, value_b: number): number {
    const defaultValue = parseInt(
      this.configService.get<string>("DEFAULT_VALUE", "0"),
      10
    );
    return value_a + value_b + defaultValue;
  }
}
