<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('course_sections', function (Blueprint $table) {
            // Add a separate index so the course_id foreign key
            // no longer depends on the old composite unique index.
            $table->index('course_id', 'course_sections_course_id_index');

            // Remove the old uniqueness rule.
            $table->dropUnique(
                'course_sections_course_id_semester_id_section_name_unique'
            );

            // Section names are unique within an offering.
            $table->unique(
                ['course_offering_id', 'section_name'],
                'course_sections_offering_section_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::table('course_sections', function (Blueprint $table) {
            $table->dropUnique('course_sections_offering_section_unique');

            $table->unique(
                ['course_id', 'semester_id', 'section_name'],
                'course_sections_course_id_semester_id_section_name_unique'
            );

            $table->dropIndex('course_sections_course_id_index');
        });
    }
};
