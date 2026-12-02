<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentSemesterSummary extends Model
{
    protected $fillable = [
        'student_id',
        'semester_id',
        'semester_gpa',
        'cumulative_gpa',
        'earned_credits',
        'attempted_credits',
        'academic_standing',
        'calculated_at',
    ];

    protected function casts(): array
    {
        return [
            'semester_gpa' => 'decimal:2',
            'cumulative_gpa' => 'decimal:2',
            'earned_credits' => 'decimal:2',
            'attempted_credits' => 'decimal:2',
            'calculated_at' => 'datetime',
        ];
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }

    public function semester(): BelongsTo
    {
        return $this->belongsTo(Semester::class);
    }
}