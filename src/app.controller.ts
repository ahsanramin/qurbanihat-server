import { Controller, Get, Param, Query, NotFoundException } from "@nestjs/common";
import animals from "./animals.json";
@Controller()
export class AppController {
  @Get() root() { return { name: "QurbaniHat Server", status: "ok", animals: animals.length }; }
  @Get("health") health() { return { status: "ok" }; }
  @Get("animals") list(@Query("sort") sort?: string, @Query("type") type?: string, @Query("search") search?: string) {
    let result = [...animals] as any[];
    if (type && type !== "All") result = result.filter(a => a.type === type);
    if (search) result = result.filter(a => (a.name + a.breed + a.location).toLowerCase().includes(search.toLowerCase()));
    if (sort === "price-asc") result.sort((a,b)=>a.price-b.price);
    if (sort === "price-desc") result.sort((a,b)=>b.price-a.price);
    return result;
  }
  @Get("animals/:id") one(@Param("id") id: string) {
    const animal = (animals as any[]).find(a => a.id === Number(id));
    if (!animal) throw new NotFoundException("Animal not found");
    return animal;
  }
}
