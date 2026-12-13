(function(){
'use strict';
angular.module('creditCardApp.dashboard').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
fetchAllCardData:function(){
const deferred=$q.defer();
$http.get(API_BASE+'/dashboard/kpis').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
fetchCards:function(){
const deferred=$q.defer();
$http.get(API_BASE+'/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();