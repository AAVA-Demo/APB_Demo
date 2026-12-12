(function(){
'use strict';
angular.module('creditCard.trends').directive('trendChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" width="800" height="400"></canvas>',
link:function(scope,element,attrs){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.months&&newData.months.length>0){
$timeout(function(){
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{
type:'line',
data:{
labels:newData.months,
datasets:[{label:'Monthly Spend',data:newData.spendValues,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]
},
options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
},100);
}
});
}
};
}]);
})();