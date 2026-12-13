(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q',function($http,$q){
var baseUrl='/api';
function getKPIs(){
var deferred=$q.defer();
$http.get(baseUrl+'/dashboard/kpis').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
function getAllCards(){
var deferred=$q.defer();
$http.get(baseUrl+'/cards/summary').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
return{getKPIs:getKPIs,getAllCards:getAllCards};
}]);
})();