(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q',function($http,$q){
const API_BASE='/api/creditcards';
this.fetchCards=function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'?userId='+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();