<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Course extends Model
{
    protected $fillable = [
        'course_code',
        'course_title',
        'description',
        'credit_hours',
        'course_type',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'credit_hours' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }
    
    public function offerings(): HasMany
{
    return $this->hasMany(CourseOffering::class);
}

    public function departments(): BelongsToMany
    {
        return $this->belongsToMany(
            Department::class,
            'course_department'
        )->withTimestamps();
    }

    public function prerequisites(): BelongsToMany
    {
        return $this->belongsToMany(
            Course::class,
            'course_prerequisites',
            'course_id',
            'prerequisite_course_id'
        )->withTimestamps();
    }

    public function requiredFor(): BelongsToMany
    {
        return $this->belongsToMany(
            Course::class,
            'course_prerequisites',
            'prerequisite_course_id',
            'course_id'
        )->withTimestamps();
    }

    public function sections(): HasMany
    {
        return $this->hasMany(CourseSection::class);
    }
}
