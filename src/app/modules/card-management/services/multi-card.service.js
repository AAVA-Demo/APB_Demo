(function(){
'use strict';
angular.module('multiCardManagement').service('MultiCardService',MultiCardService);
MultiCardService.$inject=['$q','CardDataFactory','AuthFactory'];
function MultiCardService($q,CardDataFactory,AuthFactory){
var service={getAllCards:getAllCards};
return service;
function getAllCards(){
var deferred=$q.defer();
var token=AuthFactory.getAuthToken();
if(!token){
deferred.reject('Authentication required');
return deferred.promise;
}
var cardIds=['1','2','3','4','5'];
var promises=[];
for(var i=0;i<cardIds.length;i++){
promises.push(CardDataFactory.fetchCardById(cardIds[i],token));
}
$q.all(promises).then(function(cards){
deferred.resolve(cards);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
}
})();