(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCardSummaries=function(){
var deferred=$q.defer();
$http.get('/api/cards/summary').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();