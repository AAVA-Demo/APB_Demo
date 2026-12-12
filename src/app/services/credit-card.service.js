(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardService',['$http','$q',function($http,$q){
var service={getCardDetails:getCardDetails};
return service;
function getCardDetails(cardIds){
var deferred=$q.defer();
var ids=cardIds.join(',');
$http.get('/api/cards?cardIds='+ids).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();