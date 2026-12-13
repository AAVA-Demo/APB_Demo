(function(){
'use strict';
angular.module('creditCardApp').service('cardSwitchService',['$rootScope',function($rootScope){
var self=this;
var activeCardId=null;
self.setActiveCard=function(cardId){
activeCardId=cardId;
$rootScope.$broadcast('cardSwitched',cardId);
};
self.getActiveCard=function(){
return activeCardId;
};
}]);
})();