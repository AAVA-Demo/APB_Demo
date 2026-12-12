(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardService',['$http','$q',function($http,$q){
const API_BASE='https://api.creditcard.demo';
return{
getAllCardSummaries:function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'/cards/summary?userId='+userId)
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();