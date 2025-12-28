const { Model, Sequelize } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class journal extends Model {
        static associate(models) {
            this.belongsTo(models.user, {
                foreignKey: 'userId',
                as: 'user'
            });
        }
    }

    journal.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
            field: 'user_id'
        },
        entry_date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        mood: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        image_url: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        sequelize,
        modelName: 'journal',
        timestamps: true,
        underscored: true,
        paranoid: false
    })

    return journal
}