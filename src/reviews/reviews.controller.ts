import { Controller, Get } from "@nestjs/common";
import { ReviewService } from "./reviews.service";

@Controller("api/reviews")
export class ReviewController {

constructor(private readonly reviewService: ReviewService){}









}