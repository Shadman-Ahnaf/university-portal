<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fee_structures', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fee_type_id')->constrained('fee_types');
            $table->foreignId('program_id')->nullable()->constrained('programs');
            $table->foreignId('semester_id')->nullable()->constrained('semesters');
            $table->decimal('amount', 10, 2);
            $table->string('calculation_basis');
            $table->date('effective_from');
            $table->date('effective_until');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fee_structures');
    }
};