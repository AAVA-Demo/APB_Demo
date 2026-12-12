(function(){
'use strict';
angular.module('cardManagement').factory('CardDataFactory',CardDataFactory);
CardDataFactory.$inject=['$http','$q','MockDataService'];
function CardDataFactory($http,$q,MockDataService){
var cache=null;
return{fetchAllCards:fetchAllCards};
function fetchAllCards(){
if(cache){
return $q.resolve(cache);
}
return MockDataService.getCreditCards().then(function(cards){
cache=cards;
return cards;
});
}
}
})();