(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',kpiCard);
function kpiCard(){
return{restrict:'E',scope:{title:'=',value:'=',format:'=',icon:'='},templateUrl:'src/app/modules/dashboard/views/kpi-widget.html'};
}
})();