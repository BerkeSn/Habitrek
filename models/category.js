const { Model, Sequelize } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class category extends Model {
        static associate(models) {
            this.belongsTo(models.user, {
                foreignKey: 'userId',
                as: 'user'
            });

            // Category -> Habit İlişkisi
            this.hasMany(models.habit, {
                foreignKey: 'categoryId',
                as: 'habit',
                onDelete: 'CASCADE' // Kategori silinirse içindeki alışkanlıklar da gitsin
            });
        }
    }

    category.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        color: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: '#FFF',
            validate: {
                // Sadece geçerli Hex renk kodlarını kabul et (Örn: #FFF veya #FFFFFF)
                is: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/i
            }
        },
        icon: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        sequelize,
        modelName: 'category',
        timestamps: true,
        underscored: true,
        paranoid: false
    })

    return category
}