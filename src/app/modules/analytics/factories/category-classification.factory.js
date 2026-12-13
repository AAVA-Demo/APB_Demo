(function(){
'use strict';
angular.module('app.analytics').factory('CategoryClassificationFactory',[function(){
var categories=[
{categoryId:'C1',categoryName:'Food & Dining',icon:'🍴',color:'#007bff'},
{categoryId:'C2',categoryName:'Fuel',icon:'⛽',color:'#28a745'},
{categoryId:'C3',categoryName:'Shopping',icon:'🛒',color:'#ffc107'},
{categoryId:'C4',categoryName:'Travel',icon:'✈️',color:'#dc3545'},
{categoryId:'C5',categoryName:'Entertainment',icon:'🎬',color:'#6f42c1'},
{categoryId:'C6',categoryName:'Utilities',icon:'💡',color:'#fd7e14'},
{categoryId:'C7',categoryName:'Healthcare',icon:'🏥',color:'#20c997'},
{categoryId:'C8',categoryName:'Education',icon:'📚',color:'#17a2b8'},
{categoryId:'C9',categoryName:'Miscellaneous',icon:'📦',color:'#6c757d'}
];
var factory={};
factory.getCategories=function(){
return categories;
};
factory.getCategoryByName=function(name){
return categories.find(function(c){return c.categoryName===name;});
};
factory.categorize=function(transactions){
return transactions.map(function(t){
var cat=factory.getCategoryByName(t.category);
if(cat){
t.categoryIcon=cat.icon;
t.categoryColor=cat.color;
}
return t;
});
};
return factory;
}]);
})();