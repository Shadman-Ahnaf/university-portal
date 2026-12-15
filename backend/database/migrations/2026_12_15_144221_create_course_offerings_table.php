<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('course_offerings', function (Blueprint $table) {
            $table->id();

            $table->foreignId('course_id')
                ->constrained('courses');

            $table->foreignId('department_id')
                ->constrained('departments');

            $table->foreignId('semester_id')
                ->constrained('semesters');

            // draft, submitted, approved, rejected, published
            $table->string('status')->default('draft');

            $table->foreignId('created_by')
                ->constrained('users');

            $table->foreignId('reviewed_by')
                ->nullable()
                ->constrained('users');

            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamp('published_at')->nullable();

            $table->timestamps();

            $table->unique(
                ['course_id', 'department_id', 'semester_id'],
                'course_offerings_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('course_offerings');
    }
};
