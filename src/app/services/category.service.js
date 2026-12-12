(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryService',['$http','$q',function($http,$q){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryMetadata={
'Food & Dining':{icon:'glyphicon-cutlery',color:'#FF6384'},
'Fuel':{icon:'glyphicon-oil',color:'#36A2EB'},
'Shopping':{icon:'glyphicon-shopping-cart',color:'#FFCE56'},
'Travel':{icon:'glyphicon-plane',color:'#4BC0C0'},
'Entertainment':{icon:'glyphicon-film',color:'#9966FF'},
'Utilities':{icon:'glyphicon-flash',color:'#FF9F40'},
'Healthcare':{icon:'glyphicon-heart',color:'#FF6384'},
'Education':{icon:'glyphicon-book',color:'#C9CBCF'},
'Miscellaneous':{icon:'glyphicon-tag',color:'#4BC0C0'}
};
function getCategories(){
return $q.resolve(categories);
}
function enrichWithMetadata(insights){
return insights.map(function(insight){
var meta=categoryMetadata[insight.category]||{};
return angular.extend({},insight,{icon:meta.icon,color:meta.color});
});
}
return{getCategories:getCategories,enrichWithMetadata:enrichWithMetadata};
}]);
})();