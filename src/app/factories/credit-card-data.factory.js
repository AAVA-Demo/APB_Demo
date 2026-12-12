(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q',CreditCardDataFactory]);
function CreditCardDataFactory($http,$q){
var API_ENDPOINT='/api/creditcards';
return{
getCreditCards:function(){
var deferred=$q.defer();
$http.get(API_ENDPOINT).then(function(response){
deferred.resolve(response.data||[]);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}
})();