import { Controller, Get, Param, Query, NotFoundException, Res } from "@nestjs/common";
import { landingHtml } from "./landing";
import animals from "./animals.json";
@Controller()
export class AppController {
  @Get() root(@Res() res: any) { return res.type("text/html").send(landingHtml(animals.length)); }
  @Get("docs") docs(@Res() res: any) { return res.type("text/html").send(landingHtml(animals.length)); }
  @Get("health") health() { return { status: "ok", database: process.env.MONGODB_URI ? "mongodb" : "memory-fallback" }; }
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
