import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { CalculatorController } from "./calculator/calculator.controller";
import { CalculatorService } from "./calculator/calculator.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [CalculatorController],
  providers: [CalculatorService],
})
export class AppModule {}
