<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('student_semester_summaries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students');
            $table->foreignId('semester_id')->constrained('semesters');
            $table->decimal('semester_gpa', 4, 2);
            $table->decimal('cumulative_gpa', 4, 2);
            $table->decimal('earned_credits', 8, 2);
            $table->decimal('attempted_credits', 8, 2);
            $table->string('academic_standing');
            $table->timestamp('calculated_at');
            $table->timestamps();

            $table->unique(['student_id', 'semester_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('student_semester_summaries');
    }
};