(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var service=this;
var categories=[
{categoryId:'1',categoryName:'Food & Dining',icon:'glyphicon-cutlery',color:'#FF6384'},
{categoryId:'2',categoryName:'Fuel',icon:'glyphicon-oil',color:'#36A2EB'},
{categoryId:'3',categoryName:'Shopping',icon:'glyphicon-shopping-cart',color:'#FFCE56'},
{categoryId:'4',categoryName:'Travel',icon:'glyphicon-plane',color:'#4BC0C0'},
{categoryId:'5',categoryName:'Entertainment',icon:'glyphicon-film',color:'#9966FF'},
{categoryId:'6',categoryName:'Utilities',icon:'glyphicon-flash',color:'#FF9F40'},
{categoryId:'7',categoryName:'Healthcare',icon:'glyphicon-heart',color:'#FF6384'},
{categoryId:'8',categoryName:'Education',icon:'glyphicon-book',color:'#C9CBCF'},
{categoryId:'9',categoryName:'Miscellaneous',icon:'glyphicon-th',color:'#4BC0C0'}
];
service.getCategories=function(){
return categories;
};
service.getCategoryByName=function(name){
return categories.find(function(cat){
return cat.categoryName===name;
});
};
}]);
})();