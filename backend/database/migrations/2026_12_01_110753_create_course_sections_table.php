<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('course_sections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->constrained('courses');
            $table->foreignId('semester_id')->constrained('semesters');
            $table->string('section_name');
            $table->unsignedInteger('capacity');
            $table->string('room');
            $table->string('status');
            $table->timestamps();

            $table->unique(['course_id', 'semester_id', 'section_name']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('course_sections');
    }
};