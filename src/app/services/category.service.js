(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var service=this;
var mockCategories=[
{name:'Food & Dining',icon:'fa-cutlery',color:'#FF6384'},
{name:'Fuel',icon:'fa-car',color:'#36A2EB'},
{name:'Shopping',icon:'fa-shopping-cart',color:'#FFCE56'},
{name:'Travel',icon:'fa-plane',color:'#4BC0C0'},
{name:'Entertainment',icon:'fa-film',color:'#9966FF'},
{name:'Utilities',icon:'fa-bolt',color:'#FF9F40'},
{name:'Healthcare',icon:'fa-heartbeat',color:'#FF6384'},
{name:'Education',icon:'fa-graduation-cap',color:'#C9CBCF'},
{name:'Miscellaneous',icon:'fa-ellipsis-h',color:'#4BC0C0'}
];
service.getCategories=function(){
var deferred=$q.defer();
var token=AuthFactory.getSessionToken();
setTimeout(function(){
deferred.resolve(mockCategories);
},400);
return deferred.promise;
};
}]);
})();