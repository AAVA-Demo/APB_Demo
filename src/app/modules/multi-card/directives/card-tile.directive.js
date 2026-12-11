(function(){
'use strict';
angular.module('creditCardApp.multiCard').directive('cardTile',cardTile);
function cardTile(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
templateUrl:'src/app/modules/multi-card/views/card-tile.html',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}
})();