<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // A course can belong to multiple departments.
        Schema::create('course_department', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')
                ->constrained('courses')
                ->cascadeOnDelete();

            $table->foreignId('department_id')
                ->constrained('departments')
                ->cascadeOnDelete();

            $table->timestamps();

            $table->unique(['course_id', 'department_id']);
        });

        // A course can have multiple prerequisite courses.
        Schema::create('course_prerequisites', function (Blueprint $table) {
            $table->id();

            $table->foreignId('course_id')
                ->constrained('courses')
                ->cascadeOnDelete();

            $table->foreignId('prerequisite_course_id')
                ->constrained('courses')
                ->cascadeOnDelete();

            $table->timestamps();

            $table->unique([
                'course_id',
                'prerequisite_course_id',
            ]);
        });

        // Preserve existing course-department relationships.
        DB::table('courses')
            ->whereNotNull('department_id')
            ->orderBy('id')
            ->chunkById(100, function ($courses) {
                foreach ($courses as $course) {
                    DB::table('course_department')->insertOrIgnore([
                        'course_id' => $course->id,
                        'department_id' => $course->department_id,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            });

        // Remove the old one-department restriction.
        Schema::table('courses', function (Blueprint $table) {
            $table->dropConstrainedForeignId('department_id');
        });
    }

    public function down(): void
    {
        // Restore the original department column.
        Schema::table('courses', function (Blueprint $table) {
            $table->foreignId('department_id')
                ->nullable()
                ->constrained('departments');
        });

        // Restore one department from the previous relationships.
        foreach (
            DB::table('course_department')
                ->orderBy('id')
                ->get() as $relationship
        ) {
            DB::table('courses')
                ->where('id', $relationship->course_id)
                ->whereNull('department_id')
                ->update([
                    'department_id' => $relationship->department_id,
                ]);
        }

        Schema::dropIfExists('course_prerequisites');
        Schema::dropIfExists('course_department');
    }
};
