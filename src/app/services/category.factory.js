(function(){
'use strict';
angular.module('app.analytics').factory('CategoryFactory',[function(){
var categories=[
{categoryId:'CAT01',categoryName:'Food & Dining'},
{categoryId:'CAT02',categoryName:'Fuel'},
{categoryId:'CAT03',categoryName:'Shopping'},
{categoryId:'CAT04',categoryName:'Travel'},
{categoryId:'CAT05',categoryName:'Entertainment'},
{categoryId:'CAT06',categoryName:'Utilities'},
{categoryId:'CAT07',categoryName:'Healthcare'},
{categoryId:'CAT08',categoryName:'Education'},
{categoryId:'CAT09',categoryName:'Miscellaneous'}
];
return{
getCategories:function(){
return categories;
},
categorizeTransactions:function(transactions){
return transactions;
}
};
}]);
})();