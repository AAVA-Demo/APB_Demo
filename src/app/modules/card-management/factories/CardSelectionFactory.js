(function(){
'use strict';
angular.module('multiCardManagement').factory('CardSelectionFactory',CardSelectionFactory);
CardSelectionFactory.$inject=['$rootScope'];
function CardSelectionFactory($rootScope){
var activeCardId=null;
return{
setActiveCard:function(cardId){
activeCardId=cardId;
$rootScope.$broadcast('cardChanged',cardId);
},
getActiveCard:function(){
return activeCardId;
},
switchCard:function(cardId){
var startTime=Date.now();
activeCardId=cardId;
$rootScope.$broadcast('cardChanged',cardId);
var elapsed=Date.now()-startTime;
if(elapsed>500){
console.warn('Card switch took '+elapsed+'ms, exceeds 500ms NFR');
}
}
};
}
})();