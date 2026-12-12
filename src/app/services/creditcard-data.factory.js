(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
var baseUrl='/api/creditcards';
return{
fetchCreditCards:function(userId){
var deferred=$q.defer();
$http.get(baseUrl+'?userId='+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();