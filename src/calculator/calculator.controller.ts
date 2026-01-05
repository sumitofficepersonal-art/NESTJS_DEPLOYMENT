import { Controller, Post, Body } from "@nestjs/common";
import { CalculatorService } from "./calculator.service";

class CalculateDto {
  value_a: number;
  value_b: number;
}

@Controller("calculator")
export class CalculatorController {
  constructor(private readonly calculatorService: CalculatorService) {}

  @Post("sum")
  calculateSum(@Body() body: CalculateDto) {
    const result = this.calculatorService.calculateSum(
      body.value_a,
      body.value_b
    );
    return {
      value_a: body.value_a,
      value_b: body.value_b,
      result: result,
    };
  }
}
