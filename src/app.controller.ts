import { Controller, Get, Header, Param, Query, NotFoundException } from "@nestjs/common";
import { landingHtml } from "./landing";
import animals from "./animals.json";
@Controller()
export class AppController {
  @Get() @Header("Content-Type", "text/html; charset=utf-8") root() { return landingHtml(animals.length); }
  @Get("docs") @Header("Content-Type", "text/html; charset=utf-8") docs() { return landingHtml(animals.length); }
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
