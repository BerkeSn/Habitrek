const { Model, Sequelize } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
    class user extends Model {
        static associate(models) {
            // User -> Category İlişkisi
            this.hasMany(models.category, {
                foreignKey: 'userId',
                as: 'category',
                onDelete: 'CASCADE' // Kullanıcı silinirse kategorileri de silinsin
            });

            // User -> Habit İlişkisi
            this.hasMany(models.habit, {
                foreignKey: 'userId',
                as: 'habit',
                onDelete: 'CASCADE'
            });

            // User -> Journal İlişkisi
            this.hasMany(models.journal, {
                foreignKey: 'userId',
                as: 'journal',
                onDelete: 'CASCADE'
            });
        }
    }

    user.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        avatar: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        sequelize,
        modelName: 'user',
        timestamps: true,
        underscored: true,
        paranoid: false
    })

    user.beforeCreate(async (user) => {
        if (user.password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
        }
    });

    user.beforeUpdate(async (user) => {
        if (user.changed('password')) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
        }
    });

    return user
}