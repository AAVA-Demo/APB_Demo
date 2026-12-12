(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['$http','$q',CardDataFactory]);
function CardDataFactory($http,$q){
var API_ENDPOINT='/api/cards';
return{
fetchCards:function(){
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