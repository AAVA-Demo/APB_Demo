(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiTile',kpiTile);
function kpiTile(){
return{
restrict:'E',
scope:{kpi:'=',label:'@',icon:'@'},
templateUrl:'src/app/modules/dashboard/views/kpi-tile.html',
link:function(scope,element,attrs){}
};
}
})();