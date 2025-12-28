const { Model, Sequelize } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class habit extends Model {
        static associate(models) {
            // Habit -> User İlişkisi
            this.belongsTo(models.user, {
                foreignKey: 'userId',
                as: 'user'
            });

            // Habit -> Category İlişkisi
            this.belongsTo(models.category, {
                foreignKey: 'categoryId',
                as: 'category'
            });

            // Habit -> HabitLog İlişkisi
            this.hasMany(models.habitLogs, {
                foreignKey: 'habitId',
                as: 'logs',
                onDelete: 'CASCADE' // Alışkanlık silinirse geçmiş kayıtları da silinsin
            });
        }
    }

    habit.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        frequency: {
            type: DataTypes.ENUM('weekly', 'monthly', 'yearly'),
            defaultValue: 'monthly',
            allowNull: false,
        },
        targetCount: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 1,
            validate: {
                min: 1
            }
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        sequelize,
        modelName: 'habit',
        timestamps: true,
        underscored: true,
        paranoid: false
    })

    return habit
}