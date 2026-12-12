(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CardDataAggregatorFactory','$q',function(CardDataAggregatorFactory,$q){
let cachedCards=null;
this.fetchAllCards=function(userId){
const deferred=$q.defer();
if(cachedCards){
deferred.resolve(cachedCards);
}else{
CardDataAggregatorFactory.getCards(userId).then(function(cards){
cachedCards=cards;
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();