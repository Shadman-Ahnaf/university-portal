<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('admission_records', function (Blueprint $table) {
            $table->id();
            $table->string('applicant_name');
            $table->string('applicant_email');
            $table->string('phone');
            $table->foreignId('program_id')->constrained('programs');
            $table->string('application_number')->unique();
            $table->date('application_date');
            $table->foreignId('academic_year_id')->constrained('academic_years');
            $table->string('status');
            $table->foreignId('reviewed_by')->nullable()->constrained('users');
            $table->text('remarks');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('admission_records');
    }
};