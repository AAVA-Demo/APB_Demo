(function(){
'use strict';
angular.module('creditCard.analytics').directive('trendChart',['$timeout',function($timeout){
return{
restrict:'E',scope:{data:'<'},template:'<canvas id="trendChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
let chartInstance=null;
const renderChart=function(){
if(chartInstance){
chartInstance.destroy();
}
const canvas=element.find('canvas')[0];
if(!canvas)return;
const ctx=canvas.getContext('2d');
const labels=scope.data.map(d=>d.month);
const values=scope.data.map(d=>d.totalSpend);
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',borderWidth:2,fill:true,tension:0.4}]},options:{responsive:true,maintainAspectRatio:true,plugins:{legend:{display:true,position:'top'},tooltip:{callbacks:{label:function(context){
return`Spend: $${context.parsed.y.toFixed(2)}`;
}}}},scales:{y:{beginAtZero:true,ticks:{callback:function(value){
return'$'+value;
}}}}}});
};
scope.$watch('data',function(newVal){
if(newVal&&newVal.length>0){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();