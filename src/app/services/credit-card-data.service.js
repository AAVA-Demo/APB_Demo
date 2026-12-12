(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q',function($http,$q){
var service={getAllCardData:getAllCardData};
return service;
function getAllCardData(userId){
var deferred=$q.defer();
$http.get('/api/cards/summary?userId='+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();