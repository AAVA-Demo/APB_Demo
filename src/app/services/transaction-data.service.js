(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q',function($http,$q){
var baseUrl='/api';
function getCategoryWiseSpending(){
var deferred=$q.defer();
$http.get(baseUrl+'/analytics/category-spending').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
function getMonthlyTrends(){
var deferred=$q.defer();
$http.get(baseUrl+'/analytics/monthly-trends').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
return{getCategoryWiseSpending:getCategoryWiseSpending,getMonthlyTrends:getMonthlyTrends};
}]);
})();