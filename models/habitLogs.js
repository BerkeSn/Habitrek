const { Model, Sequelize } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class habitLogs extends Model {
        static associate(models) {
            this.belongsTo(models.habit, {
                foreignKey: 'habitId',
                as: 'habit'
            });
        }
    }

    habitLogs.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        habitId: {
            type: DataTypes.UUID,
            allowNull: false,
            field: 'habit_id'
        },
        completed_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        note: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        sequelize,
        modelName: 'habitLogs',
        timestamps: true,
        underscored: true,
        paranoid: false
    })

    return habitLogs
}