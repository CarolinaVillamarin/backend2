import { IsNotEmpty, IsNumber, Max, Min } from "class-validator";

export class CreateProductoDto {
    @IsNotEmpty({
        message: 'el nombre es requerido'
    })
nombre: string;

@IsNotEmpty()
@IsNumber()
@Min(1000)
@Max(1000000)
precio: number;
}