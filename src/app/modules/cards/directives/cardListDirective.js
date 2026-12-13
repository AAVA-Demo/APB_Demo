(function(){
'use strict';
angular.module('cardManagementModule').directive('cardList',[function(){
return{
restrict:'E',
scope:{
cards:'=',
summaries:'=',
comparisonMode:'=',
onToggleSelection:'&',
isSelected:'&'
},
templateUrl:'src/app/modules/cards/views/card-list-template.html'
};
}]);
})();