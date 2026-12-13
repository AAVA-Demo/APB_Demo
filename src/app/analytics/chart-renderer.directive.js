(function(){
'use strict';
angular.module('creditCard.analytics').directive('chartRenderer',[function(){
return{restrict:'A',scope:{chartData:'='},template:'<canvas id="chart-{{$id}}" width="400" height="300"></canvas>',link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chartInstance=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chartInstance){
chartInstance.destroy();
}
var config={type:newData.type||'bar',data:{labels:newData.labels||[],datasets:[{label:'Spending',data:newData.data||[],backgroundColor:newData.type==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:['rgba(54,162,235,0.6)'],borderColor:newData.type==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:['rgba(54,162,235,1)'],borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,legend:{display:newData.type==='pie'},scales:newData.type==='line'?{yAxes:[{ticks:{beginAtZero:true}}]}:undefined}};
chartInstance=new Chart(ctx,config);
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}]);
})();