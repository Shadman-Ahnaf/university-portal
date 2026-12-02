<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users');
            $table->string('student_number')->unique();
            $table->foreignId('program_id')->constrained('programs');
            $table->date('admission_date');
            $table->foreignId('admission_semester_id')->constrained('semesters');
            $table->date('date_of_birth');
            $table->string('gender');
            $table->string('blood_group');
            $table->string('phone');
            $table->string('personal_email');
            $table->text('present_address');
            $table->text('permanent_address');
            $table->string('profile_photo');
            $table->string('status');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};